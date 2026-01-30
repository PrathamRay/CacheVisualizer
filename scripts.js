let policy = "LRU"; // default
let cache=null;
    // default settings
window.onload = () => {
    const savedPolicy = localStorage.getItem("policy") || "LRU";
    // detect mode from URL parameter (default: interactive)
    const urlParams = new URLSearchParams(window.location.search);
    // make `mode` global so other functions can read it
    window.mode = urlParams.get('mode') || window.mode || 'interactive';

    layout(savedPolicy);
    // show both mode and policy together
    showPopup(`${window.mode} mode • ${savedPolicy} policy selected`);
};
// console.log(mode)
class Cache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map(); // maintains insertion order
    }
    clear(){
        this.cache.clear();
    }
    get(key) {
        if (!this.cache.has(key)) {
            return -1; // miss
        }
        
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value); // move to most recent
        
        return value;
    }

    put(key, value) {
        // console.log('Ok till here start of the put')
        if (this.cache.has(key)) {
            if(mode==='interactive')
            showPopup(`Values changes for Node:${key} from ${this.cache.get(key)} to ${value}`)
        else
            showPopup(`Value changes for Node:${key}`)
            this.cache.delete(key);

        } else if (this.cache.size >= this.capacity) {
            let Key;
            if(policy === 'LRU'){
                console.log('Ok till here')
             Key = this.cache.keys().next().value;
            }
            else{
                 const keys = Array.from(this.cache.keys());
             Key = keys[keys.length - 1];
            }
            if(mode==='interactive')
            showPopup(`Node ${Key} with value ${this.cache.get(Key)} evicted`)
            else
                showPopup(`Node ${Key} evicted`)
            this.cache.delete(Key);
        }
        this.cache.set(key, value);
    }

    getCacheState() {
        return Array.from(this.cache.entries());
    }
}


function getSize() {
    let cap = parseInt(document.getElementById('cacheSize').value);

    if (isNaN(cap) || cap <= 0) {
        showPopup("Please enter a valid number for capacity");
        return;
    }

    cache=new Cache(cap);

    showPopup(`${policy} cache initialized with capacity ${cap}`);
    renderCache();
}


function handlePut() {
    if (!cache) { alert("Set cache size first!"); return; }
    let str = document.getElementById('putElement').value.trim();
    if(!str){
        showPopup("Please enter node and value");
    }
    const parts=str.split(/[,\s]+/)
    if (parts.length !== 2) {
        showPopup("Enter input as: key,value or key value");
        return;
    }
    let [key, value] = parts

    if(key.startsWith('('))
            key=key.slice(1);
    if(value.endsWith(')'))
            value=value.slice(0,-1);
        
    cache.put(key.trim(), value.trim());
    document.getElementById('putElement').value = '';
    renderCache();
}

function handleGet() {
    if (!cache) { alert("Set cache size first!"); return; }
    let key = document.getElementById('getElement').value;
    let val = cache.get(key.trim());
    document.getElementById('getElement').value = '';
    const str=(val === -1 ? "Cache Miss" : "Cache Hit: " + val);
    showPopup(str)
    renderCache();
}

function renderCache() {

    const bucket = document.getElementById('bucket');
    bucket.innerHTML = '';
    if (!cache) return;
    for (const [key, value] of cache.getCacheState()) {


    const wrapper=document.createElement('div')
    wrapper.className='relative group';
    const bubble=document.createElement('div')
    bubble.className='w-20 h-20 text-2xl font-bold text-white rounded-full border-cyan-950 border-2 bg-cyan-700 flex justify-center items-center cursor-pointer flex-wrap overflow-visible'
    bubble.style.aspectRatio='1';
    bubble.style.minWidth='80px';
    bubble.textContent=value;
    const popup=document.createElement('div')
    popup.className='absolute left-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow'
    popup.textContent=`node ${key}`

    wrapper.appendChild(bubble)
    wrapper.appendChild(popup);
        if(policy === 'LRU')
        document.getElementById('bucket').prepend(wrapper)
        else
        document.getElementById('bucket').append(wrapper)
    }
}
let popupTimeout;
function showPopup(val){
    const popup=document.getElementById('popup');
    clearTimeout(popupTimeout);
    popup.textContent=val
    popup.classList.remove('hidden')

    popupTimeout = setTimeout(() => {
        popup.classList.add('hidden')
    }, 2000);
}

function layout(flag) {
    
   
    localStorage.setItem("policy", flag);
  const LRUbtn = document.getElementById('LRUbtn');
  const LRUinput = document.getElementById('LRUinput');
  const MRUbtn = document.getElementById('MRUbtn');
  const MRUinput = document.getElementById('MRUinput');

  if (policy !== flag && cache) {
        cache.clear();     // empty cache
        renderCache();     // clear UI bucket
        container.innerHTML=''; // clear input container
    }
  if (flag === 'MRU') {

    policy = "MRU";

    MRUbtn.setAttribute('data-active', 'true');
    LRUbtn.removeAttribute('data-active');
    showPopup("MRU policy selected");
  } else {
    policy = "LRU";

    LRUbtn.setAttribute('data-active', 'true');
    MRUbtn.removeAttribute('data-active');
    showPopup("LRU policy selected");
  }
}
function getAll(){
    
    
    if (!cache) { alert("Set cache size first!"); return; }
    const text=document.getElementById('putElement').value.split(',');
    let container=document.getElementById('container');
    container.innerHTML='';
    for(let i=0;i<text.length;i++){
        const bubble=document.createElement('div');
            bubble.className='w-12 h-12 text-lg text-white rounded-full border-red-700 border-3 bg-rose-500 flex justify-center items-center cursor-pointer flex-wrap overflow-visible'
            bubble.style.aspectRatio='1';
            bubble.style.minWidth='40px';
            bubble.textContent=text[i].trim();
            bubble.setAttribute('id',`${i}`);
            container.append(bubble);
    }

        for (let i = 0; i < text.length; i++) {
  const element = document.getElementById(`${i}`);
        setTimeout(() => {
            element.classList.add('glow');   // add glow
            useCache(text[i].trim());
            setTimeout(() => {
                element.classList.remove('glow'); // remove glow after 2s
            }, 3000);
        }, i * 3000); // stagger by index

    }
}

function useCache(node){
    if (!cache) { alert("Set cache size first!"); 
        return; 
    }

    let val=cache.get(node);

    if(val !== -1){
        showPopup(`Cache Hit: Node ${node}`);
    }
    else
    cache.put(node, node);

    renderCache();
}




