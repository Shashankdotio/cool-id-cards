<div align="center">

# Cool ID Cards

**Create your own pop-culture ID cards.**

Add your photo and details, then download a card ready to print.

### [Make yours →](https://cool-id-cards.vercel.app)

<img src="docs/images/showcase.jpg" alt="Four finished cards: Oscorp staff ID, TVA ID, travel license and Dunder Mifflin employee ID" width="100%">

</div>

## What is it?

Cool ID Cards is a small web app for making prop ID cards inspired by shows, films and music. Pick a template, make it yours, and print it for a costume, a gift or your wall.

There's no account to create, and your photo never leaves your device.

## Card gallery

<table>
  <tr>
    <th width="25%">Oscorp Staff ID</th>
    <th width="25%">TVA ID</th>
    <th width="25%">Call Me If You Get Lost</th>
    <th width="25%">Dunder Mifflin ID</th>
  </tr>
  <tr align="center">
    <td><img src="docs/images/card-oscorp-front.jpg" alt="Front of the Oscorp staff ID" width="180"></td>
    <td><img src="docs/images/card-tva-front.jpg" alt="Front of the TVA ID" width="180"></td>
    <td><img src="docs/images/card-license-front.jpg" alt="Front of the travel license" width="200"></td>
    <td><img src="docs/images/card-office-front.jpg" alt="Front of the Dunder Mifflin ID" width="200"></td>
  </tr>
  <tr align="center">
    <td><img src="docs/images/card-oscorp-back.jpg" alt="Back of the Oscorp staff ID" width="180"></td>
    <td><img src="docs/images/card-tva-back.jpg" alt="Back of the TVA ID" width="180"></td>
    <td><img src="docs/images/card-license-back.jpg" alt="Back of the travel license" width="200"></td>
    <td><img src="docs/images/card-office-back.jpg" alt="Back of the Dunder Mifflin ID" width="200"></td>
  </tr>
  <tr align="center">
    <td>Name, number, department, logo or QR code</td>
    <td>Photo with an adjustable TVA filter</td>
    <td>Handwriting styles and your signature</td>
    <td>Job title, barcode and QR code</td>
  </tr>
</table>

<sub>These are real downloads from the app, made with an illustrated sample photo and made-up details.</sub>

## How it works

**1. Pick a template** from the [live site](https://cool-id-cards.vercel.app).

<img src="docs/images/landing-page.png" alt="Cool ID Cards landing page" width="100%">

**2. Add your photo** and crop it to fit.

<img src="docs/images/photo-crop.png" alt="Photo cropping window with a zoom slider" width="100%">

**3. Fill in your details** and watch both sides update as you type.

<img src="docs/images/card-editor.png" alt="Card editor showing front and back previews above the form" width="100%">

**4. Download** a `.zip` with the front and back as separate images.

**5. Print** at 85.6 × 54 mm, the size of a bank card.

## Features

- **Live preview** of both sides
- **Print-ready downloads:** 300 DPI PNGs
- **Private by design:** photos, signatures and QR codes are processed in your browser
- **Personal touches:** photo filters, typed or drawn signatures, custom QR codes and barcodes, depending on the template
- **Made for each card:** every template has its own fields and layout, not one generic form

## Built with

React · TypeScript · Vite · deployed on Vercel

Also uses `react-easy-crop`, `qrcode`, `JsBarcode`, `fflate` and Vercel Analytics for page statistics.

## Run it locally

You'll need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
git clone https://github.com/Shashankdotio/cool-id-cards.git
cd cool-id-cards
npm install
npm run dev
```

Then open the address shown in your terminal.

| Command | What it does |
| --- | --- |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the code |

## Request a card

Want a new template? [Open a request](https://github.com/Shashankdotio/cool-id-cards/issues).

## License and disclaimer

The code is released under the [MIT License](LICENSE). Card artwork belongs to its respective owners and is **not** covered by that license. The bundled Arimo font has its [own license](public/templates/dundermifflin/fonts/LICENSE).

This is a non-commercial fan project with no ads and no sales. It isn't affiliated with or endorsed by any studio, brand, artist, or rights holder. All names, logos, and artwork belong to their respective owners. The cards are props for cosplay and personal use only, and are not real identification.

If you own something shown here and want it changed or removed, contact me and I'll take care of it promptly.

## Contact

Questions or feedback: [@shashaaannk](https://www.instagram.com/shashaaannk/)
