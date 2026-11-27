const chatMessages = document.getElementById('chat-messages');
const chatOptions = document.getElementById('chat-options');
const chatWindow = document.getElementById('chat-window');
const chatFab = document.getElementById('chat-fab');
const closeChat = document.getElementById('close-chat');

function appendMessage(text, isUser = false) {
    const div = document.createElement('div');
    div.className = "msg " + (isUser ? 'user-msg' : 'bot-msg');
    div.innerText = text;
    chatMessages.appendChild(div);
    // Scroll to bottom
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 50);
}

function renderNode(nodeId) {
    // Look up the node in the decision tree (defined in algorithm_decisionTree.js)
    const node = decisionTreeNodes[nodeId];
    if (!node) return;
    
    // Clear old options
    chatOptions.innerHTML = '';
    
    // If returning to root, clear the chat to keep it clean if it gets too long
    if (nodeId === 'root' && chatMessages.children.length > 5) {
        setTimeout(() => { chatMessages.innerHTML = ''; }, 300);
    }
    
    // Simulate bot "typing" briefly
    setTimeout(() => {
        appendMessage(node.text, false);
        
        // Show new options
        node.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt.label;
            btn.style.animation = "fadeIn 0.3s ease-out " + (index * 0.1) + "s forwards";
            btn.style.opacity = '0';
            
            btn.onclick = () => {
                appendMessage(opt.label, true);
                chatOptions.innerHTML = ''; // Hide buttons immediately after click
                renderNode(opt.target); // Recursively render next node in the tree
            };
            chatOptions.appendChild(btn);
        });
    }, 500);
}

// Toggle chat window
chatFab.onclick = () => {
    chatWindow.classList.remove('hidden');
    if (chatMessages.children.length === 0) {
        renderNode('root'); // Start at the root of the decision tree
    }
};

closeChat.onclick = () => {
    chatWindow.classList.add('hidden');
};
