(function() {
    // Prevent double injection
    if (document.getElementById('rn-panel')) return;

    // --- UI SETUP ---
    const panel = document.createElement('div');
    panel.id = 'rn-panel';
    panel.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; width: 320px;
        background: #1a1a1b; color: white; border: 2px solid #ff4500;
        border-radius: 8px; padding: 15px; z-index: 2147483647;
        font-family: Arial, sans-serif; box-shadow: 0 10px 30px rgba(0,0,0,0.8);
    `;
    
    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #333; padding-bottom:5px; margin-bottom:10px;">
            <h3 style="color:#ff4500; margin:0; font-size:16px;">☢️ Turbo Nuke v2.3</h3>
            <span style="font-size:10px; background:#ff4500; color:white; padding:2px 6px; border-radius:4px;">FIXED</span>
        </div>
        <div id="rn-status" style="font-size:13px; color:#ccc; margin-bottom:10px; height:auto; min-height:20px;">Scanning page...</div>
        <div style="background:#333; height:6px; width:100%; margin-bottom:15px; border-radius:3px; overflow:hidden;">
            <div id="rn-bar" style="background:#ff4500; height:100%; width:0%; transition: width 0.2s;"></div>
        </div>
        <button id="rn-stop" style="width:100%; padding:10px; background:#333; color:white; border:none; cursor:pointer; font-weight:bold; border-radius:4px;">STOP (And Reload)</button>
    `;
    document.body.appendChild(panel);

    const status = document.getElementById('rn-status');
    const bar = document.getElementById('rn-bar');
    const delay = ms => new Promise(r => setTimeout(r, ms));

    document.getElementById('rn-stop').onclick = () => {
        status.innerText = "Stopping...";
        chrome.storage.local.set({ isNuking: false }, () => {
            location.reload(); 
        });
    };

    async function run() {
        // 1. LOGIN CHECK
        const modhash = window.reddit?.modhash || document.querySelector('input[name="uh"]')?.value;
        if (!modhash) {
            status.innerText = "⚠️ Error: Not logged in.";
            status.style.color = "yellow";
            return;
        }

        // 2. FIND COMMENTS
        // CRITICAL FIX: Filter out elements that are hidden (offsetParent === null) or already processed
        const comments = Array.from(document.querySelectorAll('div.thing.comment')).filter(el => 
            el.querySelector('form.del-button') && 
            !el.classList.contains('deleted') &&
            !el.classList.contains('rn-processed') && // New Check
            el.offsetParent !== null // Check if visible
        );

        // 3. IF PAGE EMPTY -> NAVIGATE
        if (comments.length === 0) {
            const nextBtn = document.querySelector('.next-button a') || 
                            Array.from(document.querySelectorAll('a')).find(el => el.innerText.includes('next ›'));

            if (nextBtn && nextBtn.href) {
                status.innerHTML = "Page Clean. <b>Navigating to NEXT page...</b>";
                status.style.color = "#00ff00";
                bar.style.width = "100%";
                await delay(1500);
                window.location.assign(nextBtn.href);
            } else {
                status.innerText = "ALL DONE! 🎉 No more pages.";
                status.style.color = "#00ff00";
                chrome.storage.local.set({ isNuking: false });
                alert("Reddit Nuke Complete.\n\nAll accessible comments deleted.");
                panel.remove();
            }
            return;
        }

        // 4. NUKE LOOP
        status.innerText = `Nuking ${comments.length} comments...`;
        
        for (let i = 0; i < comments.length; i++) {
            const com = comments[i];
            const idInput = com.querySelector('input[name="id"]');
            
            // Mark as processed immediately so we don't find it again in the next pass
            com.classList.add('rn-processed');

            if(!idInput) continue;
            const id = idInput.value;

            // Visuals
            com.style.opacity = "0.2";
            com.style.borderLeft = "5px solid #ff4500";
            
            status.innerHTML = `Deleting <b>${i + 1}/${comments.length}</b>`;
            bar.style.width = `${((i + 1) / comments.length) * 100}%`;

            // API Call
            const fd = new FormData();
            fd.append('id', id); fd.append('uh', modhash); fd.append('executed', 'deleted');

            try {
                const response = await fetch('https://old.reddit.com/api/del', {method: 'POST', body: fd});
                
                if (response.status === 429) {
                    status.innerHTML = "⚠️ <b>Rate Limit.</b> Cooling down (5s)...";
                    com.style.borderLeft = "5px solid yellow";
                    com.classList.remove('rn-processed'); // Un-mark so we retry it
                    await delay(5000);
                    i--; // Retry
                    continue; 
                }
                
                // Hide completely
                com.style.display = 'none'; 
                
            } catch (e) {
                console.error("Delete failed", e);
                // Don't retry generic errors to avoid infinite loops on "broken" comments
            }

            await delay(200); 
        }

        // 5. RE-RUN 
        run(); 
    }

    run();

})();