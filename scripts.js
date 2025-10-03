class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map(); // maintains insertion order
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
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.capacity) {
            const lruKey = this.cache.keys().next().value;
            this.cache.delete(lruKey);
        }
        this.cache.set(key, value);
    }

    getCacheState() {
        return Array.from(this.cache.entries());
    }
}

let cache = null;

function getSize() {
    let str = document.getElementById('cacheSize').value;
    let cap = parseInt(str);
    if (!isNaN(cap) && cap > 0) {
        cache = new LRUCache(cap);
        console.log("Cache capacity set to", cap);
        renderCache();
    } else {
        alert("Please enter a valid number for capacity");
    }
}

function handlePut() {
    if (!cache) { alert("Set cache size first!"); return; }
    let str = document.getElementById('putElement').value;
    let [key, value] = str.split(",");
    key=key.trim()
    value=value.trim()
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
    alert(val === -1 ? "Cache Miss" : "Cache Hit: " + val);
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
    bubble.className='w-15 h-15 text-2xl text-white rounded-full border-cyan-950 border-2 bg-cyan-700 flex justify-center items-center cursor-pointer'
    bubble.textContent=value;
    const popup=document.createElement('div')
    popup.className='absolute left-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow'
    popup.textContent=`node ${key}`

    wrapper.appendChild(bubble)
    wrapper.appendChild(popup);
    document.getElementById('bucket').prepend(wrapper)
    }
}

