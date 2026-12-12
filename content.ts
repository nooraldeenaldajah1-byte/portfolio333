export interface Project{title:{en:string;ar:string};desc:{en:string;ar:string};tech?:string[];images?:string[];github?:string;demo?:string}
export interface Video{title:string;url:string;thumb?:string}
export const LK:[string,string][]=[['LinkedIn','linkedin'],['Instagram','instagram'],['YouTube','youtube'],['GitHub','github'],['Email','email']];
export const href=(k:string,v:string)=>k==='email'?'mailto:'+v:v;
/* ============ CONTENT — edit here (photo: public/photo.jpg) ============ */
export const CONFIG={
 name:"Noor Aldeen Raed Al-Dajjah",
 photo:import.meta.env.BASE_URL+"photo.jpg",
 links:{email:"",linkedin:"https://www.linkedin.com/in/noor-aldeen-143403386",github:"",instagram:"https://www.instagram.com/nd3jj",youtube:"https://youtube.com/@node_itt"},
 youtube:{name:"node_itt",handle:"@node_itt",videos:[] as Video[]}, // videos:[{title,url,thumb}]
 formEndpoint:"", // e.g. a Formspree URL. Empty = form is NOT connected.
 skills:[ // areas of study; edit freely
  {en:"Networking",ar:"الشبكات",items:["TCP/IP","DNS","Subnetting"]},
  {en:"Linux",ar:"لينكس",items:["Command line","Permissions"]},
  {en:"Cybersecurity Fundamentals",ar:"أساسيات الأمن السيبراني",items:["CIA triad","Threats","Vulnerabilities"]},
  {en:"Web Technologies",ar:"تقنيات الويب",items:["HTML","CSS","HTTP"]},
  {en:"Programming",ar:"البرمجة",items:["Fundamentals","Problem solving"]},
  {en:"Databases",ar:"قواعد البيانات",items:["Relational model","SQL basics"]}],
 projects:[] as Project[] // {title:{en,ar},desc:{en,ar},tech:[],images:[],github:"",demo:""}
};
