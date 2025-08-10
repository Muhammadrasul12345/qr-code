    function generateQRCode() {
      const dark = document.getElementById("colorDark").value;
      const light = document.getElementById("colorLight").value;

      document.getElementById("qr").innerHTML = "";

      new QRCode(document.getElementById("qr"), {
        text: "https://your-link.com", 
        width: 256,
        height: 256,
        colorDark: dark,
        colorLight: light,
        correctLevel: QRCode.CorrectLevel.H
      });
    }


    document.getElementById("colorDark").addEventListener("input", generateQRCode);
    document.getElementById("colorLight").addEventListener("input", generateQRCode);

    generateQRCode();