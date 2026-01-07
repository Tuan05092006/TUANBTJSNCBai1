// Mapping phím với file âm thanh
const soundMap = {
    'w': 'sounds/tom-1.mp3',
    'a': 'sounds/tom-2.mp3',
    's': 'sounds/tom-3.mp3',
    'd': 'sounds/tom-4.mp3',
    'j': 'sounds/snare.mp3',
    'k': 'sounds/crash.mp3',
    'l': 'sounds/kick-bass.mp3'
};

// Hàm phát âm thanh
function playSound(key) {
    const soundFile = soundMap[key];
    if (soundFile) {
        const audio = new Audio(soundFile);
        audio.currentTime = 0;
        audio.play();
    }
}

// Hàm thêm hiệu ứng animation
function addAnimation(button) {
    button.classList.add('pressed');
    
    // Xóa class sau 100ms
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 100);
}

// Xử lý sự kiện click cho các nút drum
const drumButtons = document.querySelectorAll('.drum');

drumButtons.forEach(button => {
    button.addEventListener('click', function() {
        const key = this.dataset.key;
        playSound(key);
        addAnimation(this);
    });
});

// Xử lý sự kiện nhấn phím
document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    
    // Kiểm tra xem phím có trong soundMap không
    if (soundMap[key]) {
        playSound(key);
        
        // Tìm button tương ứng và thêm animation
        const button = document.querySelector(`.drum[data-key="${key}"]`);
        if (button) {
            addAnimation(button);
        }
    }
});

// Ngăn chặn việc giữ phím liên tục
let keyPressed = {};

document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    
    if (keyPressed[key]) return; // Nếu đang giữ phím, không làm gì
    keyPressed[key] = true;
});

document.addEventListener('keyup', function(event) {
    const key = event.key.toLowerCase();
    keyPressed[key] = false;
});

// Log thông báo khi trang load xong
console.log('🥁 Drum Kit đã sẵn sàng! Nhấn phím w, a, s, d, j, k, l để chơi.');
