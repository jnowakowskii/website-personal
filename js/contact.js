const initContactCopy = () => {
    const copyButtons = document.querySelectorAll(".contact-copy");
    if (!copyButtons.length) return;

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
    };

    copyButtons.forEach((button) => {
        const originalText = button.textContent.trim();
        let resetTimer = null;

        button.addEventListener("click", async () => {
            const valueToCopy = button.dataset.copy || originalText;
            try {
                await copyText(valueToCopy);
                button.textContent = "skopiowano!";

                if (resetTimer) clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    button.textContent = originalText;
                    resetTimer = null;
                }, 2000);
            } catch {
                window.location.href = `mailto:${valueToCopy}`;
            }
        });
    });
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactCopy);
} else {
    initContactCopy();
}
