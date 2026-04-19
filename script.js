const whiteTab = document.querySelector('#white-tab');
const whiteTabButtons = document.querySelectorAll('[data-white-id]');

const transparentTab = document.querySelector('#transparent-tab');
const transparentTabButtons = document.querySelectorAll('[data-transparent-id]');


//-------
function chooseTab(event){
    
    const choosingTabId = event.target.dataset.whiteId || 
                          event.target.closest('[data-white-id]').dataset.whiteId;
    whiteTabButtons.forEach(button => {
        const idCurrentTab = button.dataset.whiteId;
        if(idCurrentTab === choosingTabId) button.classList.add('active');
        else button.classList.remove('active');
    })            
    
}

function chooseTransparentTab(event){
    const choosingTabId = event.target.dataset.transparentId || 
                          event.target.closest('[data-transparent-id]').dataset.transparentId;
    transparentTabButtons.forEach(button => {
        const idCurrentTab = button.dataset.transparentId;
        if(idCurrentTab === choosingTabId) button.classList.add('active');
        else button.classList.remove('active');
    })    
}

//---------
whiteTab.addEventListener('click', chooseTab);
transparentTab.addEventListener('click', chooseTransparentTab);

