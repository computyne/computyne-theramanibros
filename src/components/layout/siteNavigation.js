import nav from '../../../public/data/nav-items.json';
export const CONTACT_PATH='/contact-us';
export const navigation=nav.filter(x=>x.path!=='/').map(x=>x.name==='Contact Us'?{...x,path:CONTACT_PATH}:x);
export const social=[['Facebook','facebook-f','https://www.facebook.com/computyne/'],['YouTube','youtube','https://www.youtube.com/@computyne'],['X','x-twitter','https://x.com/computyne'],['LinkedIn','linkedin-in','https://www.linkedin.com/company/computyne/']];
export const contact=[['Phone','phone','+1 402-513-7304','tel:+14025137304'],['Email','envelop','info@computyne.com','mailto:info@computyne.com'],['Location','location','3/2, Alpha Arcade, Infocity Circle, Gandhinagar 382010, India']];
