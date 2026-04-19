const whiteTab = document.querySelector('#white-tab');
const whiteTabButtons = document.querySelectorAll('[data-white-id]');

function chooseTab(event){
    
    const choosingTabId = event.target.dataset.whiteId;
    
    whiteTabButtons.forEach(button => {
        const idCurrentTab = button.dataset.whiteId;
        if(idCurrentTab === choosingTabId) button.classList.add('active');
        else button.classList.remove('active');
    })            
    
}

whiteTab.addEventListener('click', chooseTab);

