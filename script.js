// Modal Functions
function openPostModal() {
    document.getElementById('postModal').style.display = 'block';
}

function closePostModal() {
    document.getElementById('postModal').style.display = 'none';
}

function submitPost() {
    const postText = document.getElementById('postText').value;
    if (postText.trim()) {
        alert('Post submitted: ' + postText);
        document.getElementById('postText').value = '';
        closePostModal();
    } else {
        alert('Please write something before posting');
    }
}

// Profile Functions
function editProfile() {
    document.getElementById('editModal').style.display = 'block';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

function saveProfile() {
    const fullName = document.getElementById('fullName').value;
    const bio = document.getElementById('bio').value;
    if (fullName.trim() && bio.trim()) {
        alert('Profile updated successfully!');
        closeEditModal();
    } else {
        alert('Please fill all fields');
    }
}

// Like Post Function
function likePost(button) {
    if (button.textContent.includes('👍')) {
        button.style.color = '#667eea';
        button.style.fontWeight = 'bold';
        button.textContent = '👍 Liked';
    } else {
        button.style.color = '#666';
        button.style.fontWeight = 'normal';
        button.textContent = '👍 Like';
    }
}

// Comment Function
function commentPost() {
    alert('Comment feature coming soon!');
}

// Messages Functions
function openConversation(element, name) {
    // Remove active class from all conversations
    document.querySelectorAll('.conversation').forEach(el => {
        el.classList.remove('active');
    });
    // Add active class to clicked conversation
    element.classList.add('active');
    // Update chat header
    document.getElementById('chatName').textContent = name;
}

function sendMessage(event) {
    // Allow sending with Enter key
    if (event && event.key !== 'Enter') return;
    
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        // Create message element
        const chatMessages = document.querySelector('.chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message sent';
        messageDiv.innerHTML = `
            <p>${message}</p>
            <span class="msg-time">Just now</span>
        `;
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Clear input
        messageInput.value = '';
        
        // Simulate reply after 1 second
        setTimeout(() => {
            const replyDiv = document.createElement('div');
            replyDiv.className = 'message received';
            replyDiv.innerHTML = `
                <p>Thanks for your message!</p>
                <span class="msg-time">Just now</span>
            `;
            chatMessages.appendChild(replyDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
}

// Logout Function
function logout() {
    const confirm_logout = confirm('Are you sure you want to logout?');
    if (confirm_logout) {
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const postModal = document.getElementById('postModal');
    const editModal = document.getElementById('editModal');
    
    if (event.target === postModal) {
        postModal.style.display = 'none';
    }
    if (event.target === editModal) {
        editModal.style.display = 'none';
    }
}

// Update active navigation link
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
