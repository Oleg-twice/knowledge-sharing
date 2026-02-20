export function showNotification(message: string) {
  const toast = document.createElement('div');

  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.top = '16px';
  toast.style.right = '16px';
  toast.style.padding = '10px 14px';
  toast.style.borderRadius = '8px';
  toast.style.fontSize = '14px';
  toast.style.boxShadow = '0 6px 16px rgba(0,0,0,0.15)';
  toast.style.zIndex = '9999';
  toast.style.background =  '#fff';
  toast.style.color =  '#111';
  toast.style.border = '1px solid #eee';
  toast.style.transition = 'opacity 150ms ease, transform 150ms ease';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(-6px)';

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';
    setTimeout(() => toast.remove(), 200);
  }, 2000);
}