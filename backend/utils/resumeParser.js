// This file should be replaced with a real parser (NLP or third-party)
const fs = require('fs');
module.exports.parse = async (filePath) =>{
  try{
    const text = fs.readFileSync(filePath,'utf8');
    const words = text.split(/[^A-Za-z]+/).map(w=>w.toLowerCase()).filter(Boolean);
    const freq = {};
    words.forEach(w=> freq[w] = (freq[w]||0)+1);
    const top = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,20).map(x=>x[0]);
    return { skills: top.slice(0,6) };
  }catch(e){ return { skills: [] } }
}
