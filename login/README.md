# Hordecore — Login Screen

An interactive iOS login prototype for Hordecore (fintech / commerce). Open
[`index.html`](./index.html) in any browser, or run a static server from the repo
root and visit `/login/`.

It's a single self-contained file — no build step, no dependencies.

## The flow

Built on research into how top fintech apps (bunq, Revolut, Monzo, N26,
Starling, Affirm, Vestiaire) handle authentication:

1. **Sign in** — leads with *Continue with Apple* / *Google*, then phone-number
   identity as the primary path. *Use email instead* reveals email + password.
2. **Verify** — 6-digit SMS OTP with auto-advancing inputs and paste support.
3. **Face ID** — post-sign-in biometric enrolment, framed as a benefit, with an
   equal-weight *Skip for now*.
4. **Passcode** — the returning-user unlock: custom numeric keypad, filling dots,
   a *Use Face ID* shortcut, and an always-visible *Forgot?* recovery link.

The pill bar at the bottom is a **demo control** to jump between screens — it is
not part of the product UI.

## Design principles applied

- Biometrics are the default return path; a passcode is always the fallback.
- Minimise typing: phone-first identity, one-tap SSO, autofill-friendly inputs.
- A custom keypad (never the system keyboard) signals "this is money".
- Recovery is a first-class action, never hidden behind an error state.
- One high-contrast primary CTA, anchored in the thumb zone.
- Reassuring micro-copy over bare permission walls.

## Identity

Committed dark "vault" theme — deep graphite ground, emerald primary
(`#12B981`, money / growth), warm gold accent, SF system type for native iOS
feel. Colours are defined as CSS custom properties at the top of the file, so
the palette can be swapped for Hordecore's real brand tokens in one place.

## Accessibility & implementation notes

- Semantic inputs with `aria-label`s, `inputmode`, and `autocomplete` hints.
- Visible focus states; honours `prefers-reduced-motion`.
- Responsive: renders as a device mockup on desktop, full-bleed on phones.
- This is a front-end prototype — SSO, OTP delivery, and biometric APIs are
  mocked and need wiring to real auth services for production.
