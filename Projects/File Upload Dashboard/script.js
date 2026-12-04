const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const dropZone = document.getElementById("dropZone");
const fileList = document.getElementById("fileList");
const fileCount = document.getElementById("fileCount");

const clearAllBtn = document.getElementById("clearAllBtn");
const uploadBtn = document.getElementById("uploadBtn");

const uploadStatus = document.getElementById("uploadStatus");
const overallProgress = document.getElementById("overallProgress");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

const MAX_FILE_SIZE = 10 * 1024 * 1024;

let selectedFiles = [];
let isUploading = false;


// Format file size
function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";

  if (bytes < 1024 * 1024) {
    return (bytes / 1024).toFixed(1) + " KB";
  }

  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}


// Get file icon
function getFileType(file) {
  const type = file.type;

  if (type.startsWith("image/")) {
    return { icon: "🖼️", className: "image" };
  }

  if (type === "application/pdf") {
    return { icon: "📕", className: "pdf" };
  }

  if (
    type.includes("word") ||
    type.includes("document") ||
    type.includes("text/")
  ) {
    return { icon: "📘", className: "document" };
  }

  if (
    type.includes("spreadsheet") ||
    type.includes("excel")
  ) {
    return { icon: "📗", className: "document" };
  }

  return { icon: "📁", className: "other" };
}


// Add selected files
function addFiles(files) {
  if (isUploading) return;

  const incomingFiles = Array.from(files);

  incomingFiles.forEach(file => {
    if (file.size > MAX_FILE_SIZE) {
      alert(`${file.name} exceeds the 10 MB file size limit.`);
      return;
    }

    const alreadyExists = selectedFiles.some(
      existing =>
        existing.name === file.name &&
        existing.size === file.size &&
        existing.lastModified === file.lastModified
    );

    if (alreadyExists) return;

    selectedFiles.push({
      file,
      progress: 0,
      status: "Ready"
    });
  });

  renderFiles();

  fileInput.value = "";
}


// Render files
function renderFiles() {
  fileList.replaceChildren();

  fileCount.textContent =
    `${selectedFiles.length} file${selectedFiles.length !== 1 ? "s" : ""} selected`;

  clearAllBtn.disabled = selectedFiles.length === 0;
  uploadBtn.disabled = selectedFiles.length === 0 || isUploading;

  if (selectedFiles.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";

    const icon = document.createElement("span");
    icon.textContent = "📁";

    const message = document.createElement("p");
    message.textContent = "No files selected yet";

    emptyState.append(icon, message);
    fileList.appendChild(emptyState);

    return;
  }

  selectedFiles.forEach((item, index) => {
    const file = item.file;
    const fileType = getFileType(file);

    const fileItem = document.createElement("div");
    fileItem.className = "file-item";

    const icon = document.createElement("div");
    icon.className = `file-icon ${fileType.className}`;
    icon.textContent = fileType.icon;

    const details = document.createElement("div");
    details.className = "file-details";

    const name = document.createElement("h4");
    name.textContent = file.name;

    const size = document.createElement("p");
    size.textContent = formatSize(file.size);

    const progress = document.createElement("div");
    progress.className = "file-progress";

    const progressBar = document.createElement("div");
    progressBar.style.width = `${item.progress}%`;

    progress.appendChild(progressBar);

    const status = document.createElement("p");
    status.className = "file-state";
    status.textContent = item.status;

    details.append(name, size, progress, status);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-file";
    removeButton.textContent = "×";
    removeButton.title = "Remove file";
    removeButton.setAttribute("aria-label", `Remove ${file.name}`);

    removeButton.addEventListener("click", () => {
      if (isUploading) return;

      selectedFiles.splice(index, 1);
      renderFiles();
      resetProgress();
    });

    fileItem.append(icon, details, removeButton);
    fileList.appendChild(fileItem);
  });
}


// Open file picker
browseBtn.addEventListener("click", () => {
  if (!isUploading) fileInput.click();
});

dropZone.addEventListener("click", event => {
  if (
    !isUploading &&
    event.target !== browseBtn
  ) {
    fileInput.click();
  }
});


// File input change
fileInput.addEventListener("change", event => {
  addFiles(event.target.files);
});


// Drag and drop
["dragenter", "dragover"].forEach(eventName => {
  dropZone.addEventListener(eventName, event => {
    event.preventDefault();

    if (!isUploading) {
      dropZone.classList.add("drag-over");
    }
  });
});

["dragleave", "drop"].forEach(eventName => {
  dropZone.addEventListener(eventName, event => {
    event.preventDefault();
    dropZone.classList.remove("drag-over");
  });
});

dropZone.addEventListener("drop", event => {
  if (!isUploading) {
    addFiles(event.dataTransfer.files);
  }
});


// Clear all files
clearAllBtn.addEventListener("click", () => {
  if (isUploading) return;

  selectedFiles = [];
  renderFiles();
  resetProgress();
  uploadStatus.textContent = "";
});


// Reset progress
function resetProgress() {
  overallProgress.classList.remove("show");
  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
}


// Demo upload animation
function uploadFiles() {
  if (selectedFiles.length === 0 || isUploading) return;

  isUploading = true;

  uploadStatus.textContent = "";
  overallProgress.classList.add("show");

  uploadBtn.disabled = true;
  uploadBtn.textContent = "Uploading...";

  selectedFiles.forEach(item => {
    item.progress = 0;
    item.status = "Uploading...";
  });

  renderFiles();

  let progress = 0;

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 5;

    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);

      selectedFiles.forEach(item => {
        item.progress = 100;
        item.status = "Completed ✓";
      });

      progressFill.style.width = "100%";
      progressPercent.textContent = "100%";

      renderFiles();

      isUploading = false;

      uploadBtn.disabled = false;
      uploadBtn.textContent = "Upload Again";

      uploadStatus.textContent =
        "✓ Demo upload completed successfully!";

      return;
    }

    progressFill.style.width = `${progress}%`;
    progressPercent.textContent = `${progress}%`;

    selectedFiles.forEach(item => {
      item.progress = progress;
      item.status = "Uploading...";
    });

    renderFiles();

  }, 300);
}


// Upload button
uploadBtn.addEventListener("click", uploadFiles);