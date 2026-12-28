import { preview } from 'vite'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const interactive = process.argv.includes('--login')
const server = process.env.TEST_URL
  ? null
  : await preview({
      build: { outDir: process.env.TEST_DIST || 'dist' },
      preview: { host: '127.0.0.1' },
    })
const url = process.env.TEST_URL || server.resolvedUrls.local[0]
const browser = await chromium.launch({
  channel: 'chrome',
  headless: !interactive,
})
try {
  const context = await browser.newContext()
  const page = await context.newPage()
  const dashboard = 'nav [href$="/dashboard"]'
  page.setDefaultTimeout(10000)
  const guest = 'nav button.btn-secondary'
  const checkGuest = async () => {
    await page.waitForSelector(guest)
    assert.equal(await page.locator(guest).innerText(), 'Login / Signup')
    assert.equal(
      await page.locator('nav .btn-primary').innerText(),
      'Enquire Now',
    )
    assert.equal(
      await page.locator('nav .btn-primary, nav .btn-secondary').count(),
      2,
    )
    assert.equal(await page.locator(dashboard).count(), 0)
    assert(
      await page.evaluate(
        () =>
          !localStorage.getItem('token') &&
          !localStorage.getItem('instachat.session'),
      ),
    )
  }

  await page.goto(url)
  await checkGuest()
  await page.reload()
  await checkGuest()
  for (const width of [1366, 390, 320]) {
    await page.setViewportSize({ width, height: 760 })
    if (width < 1100) await page.click('#menu-toggle')
    await checkGuest()
    await page.click(guest)
    await page.waitForSelector('#login-email')
    await page.click('[aria-label="Show password"]')
    assert.equal(await page.getAttribute('#login-password', 'type'), 'text')
    await page.click('dialog [type=submit]')
    await page.waitForSelector('#login-email-error')
    await page.click('#tab-1')
    const wizard = page.frameLocator('dialog iframe')
    await wizard.locator('.registration-embed').waitFor()
    const next = () => wizard.getByRole('button', { name: 'Next' }).click()
    const fill = async (fields) => {
      for (const [key, value] of Object.entries(fields)) {
        await wizard.locator('[name="' + key + '"]').fill(value)
      }
    }
    await next()
    await wizard.getByText(/Company Name is required/).waitFor()
    await fill({ businessName: 'UI Check', address: 'Demo street' })
    await page.click('#tab-0')
    await page.waitForSelector('#login-email')
    await page.click('#tab-1')
    await next()
    await fill({
      firstName: 'Test',
      lastName: 'Visitor',
      username: 'ui-check',
      mobileNumber: '9999999999',
      email: 'nonexistent@example.invalid',
    })
    await next()
    await fill({ password: 'ReviewOnly123', confirmPassword: 'ReviewOnly123' })
    await next()
    await next()
    await wizard
      .getByText(/valid HTTP or HTTPS document URL/)
      .first()
      .waitFor()
    for (const key of [
      'gstCertificate',
      'panCard',
      'businessRegistration',
      'addressProof',
    ]) {
      await fill({ [key]: 'https://example.invalid/' + key + '.pdf' })
    }
    await next()
    await wizard.locator('[name=upiId]').waitFor()
    await next()
    await wizard.getByText('Submit Registration').waitFor()
    assert(
      await wizard
        .locator('html')
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    )
    assert(
      await page
        .locator('.login-panel')
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    )
    await page.click('#tab-0')
    if (width === 1366 && !interactive && process.argv.includes('--invalid')) {
      await page.fill('#login-email', 'navigation-check@example.invalid')
      await page.fill('#login-password', 'InvalidTestPassword1')
      const response = page.waitForResponse(
        (r) =>
          r.url().endsWith('/api/vendor/login') &&
          r.request().method() === 'POST',
        { timeout: 90000 },
      )
      await page.click('dialog [type=submit]')
      const result = await response
      console.log('Live login response', result.status())
      assert.equal(result.status(), 401)
      await page
        .locator('dialog form [role=status]')
        .filter({ hasText: /invalid email or password/i })
        .waitFor()
      await checkGuest()
    }
    await page.click('[aria-label="Close login"]')
    await page.waitForSelector('dialog', { state: 'detached' })
    assert.equal(page.url(), url)
    console.log(
      width,
      'combined navbar, login, tabs, six registration steps and validation passed',
    )
  }
  await page.setViewportSize({ width: 1366, height: 840 })
  await page.click(guest)
  await page.click('dialog [href$="/forgot-password"]')
  await page.waitForURL('**/forgot-password')
  await page.getByText(/Enter your email and we.ll send you a link/i).waitFor()
  console.log('Password recovery form passed')
  await page.goto(url)
  await page.click('.whatsapp > button')
  await page.waitForSelector('#support-chat input')
  await page.click('[aria-label="Close chat"]')
  await page.click('nav .btn-primary')
  await page.waitForSelector('[role=dialog]')
  await page.goto(url + 'dashboard')
  await page.waitForURL('**/signin')
  await page.goto(url)
  await checkGuest()
  console.log(
    'Fresh Chrome context, refresh, guest navigation, enquiry and widget passed',
  )

  if (process.argv.includes('--fixture')) {
    assert(!interactive && !process.env.TEST_URL)
    const vendor = {
      _id: 'fixture', email: 'test@example.com', firstName: 'Test',
      approvalStatus: 'Approved', accountStatus: 'Active',
    }
    const iat = Math.floor(Date.now() / 1000)
    const claims = { sub: vendor._id, iat, exp: iat + 600 }
    const token = 'test.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.test'
    let logins = 0
    let verified = 0
    await context.route('**/*', route => {
      const req = route.request()
      const target = new URL(req.url())
      if (target.origin === new URL(url).origin) return route.continue()
      let data = {}
      if (target.pathname === '/api/vendor/login') {
        logins++
        data = { token, vendor }
      }
      if (target.pathname === '/api/vendor/me') {
        if (req.headers().authorization !== 'Bearer ' + token) return route.abort()
        verified++
        data = { vendor }
      }
      return route.fulfill({ json: { isSuccess: true, success: true, data } })
    })
    await page.click(guest)
    await page.fill('#login-email', vendor.email)
    await page.fill('#login-password', 'ReviewOnly123')
    await page.click('dialog [type=submit]')
    await page.click(dashboard)
    await page.waitForURL(url + 'dashboard')
    const menu = page.locator('[aria-label="Profile menu"]')
    await menu.waitFor()
    await page.reload()
    await menu.waitFor()
    assert.equal(logins, 1)
    assert(verified >= 3)
    console.log('Fixture login, Dashboard and authenticated reload passed')
  }

  if (interactive) {
    await page.click(guest)
    console.log('Sign in with an approved vendor in Chrome within 3 minutes.')
    await page.waitForSelector(dashboard, { timeout: 180000 })
    await page.waitForSelector('dialog', { state: 'detached' })
    assert.equal(page.url(), url)
    assert.equal(await page.locator(guest).count(), 0)
    const verification = page.waitForResponse(
      (r) =>
        r.url().endsWith('/api/vendor/me') && r.request().method() === 'GET',
    )
    await page.reload()
    assert((await verification).ok())
    await page.waitForSelector(dashboard)
    assert.equal(await page.locator(guest).count(), 0)
    const [panel] = await Promise.all([
      context.waitForEvent('page'),
      page.click(dashboard, { modifiers: ['Control'] }),
    ])
    await panel.waitForURL('**/dashboard')
    await panel.click('[aria-label="Profile menu"]')
    await panel.getByRole('menuitem', { name: 'Logout' }).click()
    await panel.waitForURL('**/signin')
    await page.bringToFront()
    await checkGuest()
    await page.reload()
    await checkGuest()
    console.log(
      'Login, authenticated refresh, panel logout and signed-out refresh passed',
    )
  }
} finally {
  await browser.close()
  server?.httpServer.close()
}
