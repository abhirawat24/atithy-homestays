export const sendWhatsApp = (message)=>{
const phone="919639955590";
const url =
`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
window.open(url,"_blank");
}