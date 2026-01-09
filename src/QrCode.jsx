import { useState } from "react"


  const QrCode = () => {
 const[img,setImg]= useState("");
 const[loading,setLoading]=useState(false);
 const[qrData,setQrData]=useState("https://youtube.com/");
 const[qrSize,setQrsize]=useState("150");
async function generateqr(){
  setLoading(true);
  try{
    const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
    setImg(url);

  }catch(error){
    console.error("error generating qr code",error)


  }finally{
    setLoading(false);
  }
}
function downloadQr(){
  fetch(img)
  .then((responce)=>responce.blob())
  .then((blob)=>{
    const link =document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download="qrcode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  })
  .catch((error)=>{
    console.error("Error downloading QR code",error);
  });

  
 }
  return (
    <div className="app-Container">
      <h1>QR code generator</h1>
      {loading &&<p>please wait...</p>}
        {img &&<img src={img} className="qr-image"/>}
        <div>
            <label htmlFor="dataInput" className="input-label">
                Data for QR code:
            </label>
            <input type="text" id="dataInput"  value={qrData} onChange={(e)=>setQrData(e.target.value)} placeholder="enter the data for QR code"/>

              <label htmlFor="sizeInput" className="input-label">
                Image size (e.g.,150)
            </label>
            <input type="text"id="sateInput" value={qrSize} onChange={(e)=>setQrsize(e.target.value)} placeholder="enter the img size" />
             <button className="g-button"disabled={loading} onClick={generateqr}>Generate QR code</button>
             <button className="d-button" onClick={downloadQr}>Download QR code</button>
        </div>

      <p className="footer">Designed by <a href="https://www.linkedin.com/in/syed-it-14a9172a3">syed</a></p>
    </div>
    
  )
}
export default QrCode;

