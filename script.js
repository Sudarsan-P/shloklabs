const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const submitBtn = document.getElementById('submitBtn');

let uploadedFile = null;

uploadBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
        uploadedFile = fileInput.files[0];
        submitBtn.style.display = 'inline-block';
        showUploadStatus(true);
    }
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    if (e.dataTransfer.files.length > 0) {
        uploadedFile = e.dataTransfer.files[0];
        submitBtn.style.display = 'inline-block';
        showUploadStatus(true);
    }
});

submitBtn.addEventListener('click', () => {
    if (!uploadedFile) {
        alert('Please upload an image first.');
        return;
    }
    analyzeImage(uploadedFile);
    showUploadStatus(false);
});

function analyzeImage(file) {
    const fileSizeKB = (file.size / 1024).toFixed(2);
    alert(`Image Analysis:\nName: ${file.name}\nType: ${file.type}\nSize: ${fileSizeKB} KB`);
}

function showUploadStatus(isUploaded) {
    if (isUploaded) {
        if (!showUploadStatus.hasShown) {
            alert('Image uploaded successfully.');
            showUploadStatus.hasShown = true;
        }
    } else {
        showUploadStatus.hasShown = false;
    }
}

