const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

const toolButtons = document.querySelectorAll(".tool-btn");

// Escape HTML to prevent user input from becoming executable markup
function escapeHTML(text) {
  return text.replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// Allow only safe web links
function safeURL(url) {
  try {
    const parsed = new URL(url, window.location.href);

    if (["http:", "https:", "mailto:"].includes(parsed.protocol)) {
      return escapeHTML(url);
    }
  } catch (error) {
    return "";
  }

  return "";
}

// Format inline Markdown
function parseInline(text) {
  let result = escapeHTML(text);

  // Inline code
  result = result.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Bold
  result = result.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  result = result.replace(/__(.+?)__/g, "<strong>$1</strong>");

  // Italic
  result = result.replace(/\*(.+?)\*/g, "<em>$1</em>");
  result = result.replace(/_(.+?)_/g, "<em>$1</em>");

  // Links
  result = result.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,
    (match, label, url) => {
      const safeLink = safeURL(url);

      if (!safeLink) return label;

      return `<a href="${safeLink}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
  );

  return result;
}

// Convert Markdown into HTML
function parseMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");

  let html = "";
  let inList = false;
  let inOrderedList = false;
  let inCodeBlock = false;
  let codeLines = [];

  function closeList() {
    if (inList) {
      html += inOrderedList ? "</ol>" : "</ul>";
      inList = false;
      inOrderedList = false;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();

    // Code blocks
    if (trimmed.startsWith("```")) {
      closeList();

      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLines = [];
      } else {
        html += `<pre><code>${escapeHTML(codeLines.join("\n"))}</code></pre>`;
        inCodeBlock = false;
      }

      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    // Empty lines
    if (!trimmed) {
      closeList();
      continue;
    }

    // Horizontal rule
    if (/^(---+|\*\*\*+|___+)$/.test(trimmed)) {
      closeList();
      html += "<hr>";
      continue;
    }

    // Headings
    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);

    if (heading) {
      closeList();

      const level = heading[1].length;
      html += `<h${level}>${parseInline(heading[2])}</h${level}>`;
      continue;
    }

    // Blockquotes
    const quote = trimmed.match(/^>\s?(.*)$/);

    if (quote) {
      closeList();
      html += `<blockquote>${parseInline(quote[1])}</blockquote>`;
      continue;
    }

    // Unordered list
    const unordered = trimmed.match(/^[-*+]\s+(.+)$/);

    if (unordered) {
      if (!inList || inOrderedList) {
        closeList();
        html += "<ul>";
        inList = true;
      }

      html += `<li>${parseInline(unordered[1])}</li>`;
      continue;
    }

    // Ordered list
    const ordered = trimmed.match(/^\d+\.\s+(.+)$/);

    if (ordered) {
      if (!inList || !inOrderedList) {
        closeList();
        html += "<ol>";
        inList = true;
        inOrderedList = true;
      }

      html += `<li>${parseInline(ordered[1])}</li>`;
      continue;
    }

    // Normal paragraph
    closeList();
    html += `<p>${parseInline(trimmed)}</p>`;
  }

  closeList();

  // Close an unfinished code block
  if (inCodeBlock) {
    html += `<pre><code>${escapeHTML(codeLines.join("\n"))}</code></pre>`;
  }

  return html;
}

// Update preview
function updatePreview() {
  const markdown = markdownInput.value;

  preview.innerHTML = parseMarkdown(markdown);

  updateCounts();
}

// Update word and character counts
function updateCounts() {
  const text = markdownInput.value.trim();

  const words = text
    ? text.split(/\s+/).length
    : 0;

  wordCount.textContent = `${words} ${words === 1 ? "word" : "words"}`;
  charCount.textContent = `${markdownInput.value.length} characters`;
}

// Insert Markdown using toolbar
function insertMarkdown(text) {
  const start = markdownInput.selectionStart;
  const end = markdownInput.selectionEnd;

  const currentText = markdownInput.value;

  markdownInput.value =
    currentText.substring(0, start) +
    text +
    currentText.substring(end);

  markdownInput.focus();

  const cursorPosition = start + text.length;

  markdownInput.setSelectionRange(
    cursorPosition,
    cursorPosition
  );

  updatePreview();
}

// Toolbar buttons
toolButtons.forEach(button => {
  button.addEventListener("click", () => {
    insertMarkdown(button.dataset.insert);
  });
});

// Live preview
markdownInput.addEventListener("input", updatePreview);

// Copy Markdown
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(markdownInput.value);

    copyBtn.textContent = "✓ Copied!";

    setTimeout(() => {
      copyBtn.textContent = "📋 Copy";
    }, 1500);

  } catch (error) {
    copyBtn.textContent = "Copy unavailable";

    setTimeout(() => {
      copyBtn.textContent = "📋 Copy";
    }, 1500);
  }
});

// Download Markdown file
downloadBtn.addEventListener("click", () => {
  const markdown = markdownInput.value;

  const blob = new Blob([markdown], {
    type: "text/markdown"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "my-markdown.md";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

// Clear editor
clearBtn.addEventListener("click", () => {
  const confirmed = confirm("Are you sure you want to clear the editor?");

  if (!confirmed) return;

  markdownInput.value = "";
  updatePreview();
  markdownInput.focus();
});

// Initial preview
updatePreview();