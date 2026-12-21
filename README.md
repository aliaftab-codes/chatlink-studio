# ChatLink Studio

A lightweight, responsive WhatsApp link and QR code generator. No account or backend required.

## MVP features
- Generate a WhatsApp click-to-chat URL using an international phone number.
- Add an optional pre-filled message.
- Copy the generated URL and open WhatsApp.
- Generate and download a QR code as PNG.
- Responsive layout, privacy and terms pages.
- No form data is sent to a ChatLink Studio backend.

## Run locally
Open `index.html` in a browser. The QR code library is loaded from cdnjs, so QR generation requires an internet connection.

## Deploy with GitHub Pages
1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. GitHub will publish the site at `https://aliaftab-codes.github.io/chatlink-studio/` after the Pages build completes.

## Notes before public promotion
- Replace the generic privacy contact wording with a real support email or contact page.
- Review the privacy and terms text for your operating jurisdiction.
- Test on iOS and Android, including WhatsApp installed/not installed and QR downloads.
- The phone number is validated for digit length, not verified as an active WhatsApp account.
- Do not use the tool for unsolicited messaging or spam.

## Roadmap
Campaign-specific links, UTM/source labels, branded short links, and aggregate click analytics can be considered after the MVP is validated. These features require an appropriate backend and privacy review.