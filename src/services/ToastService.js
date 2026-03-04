// Native toast notification service using browser APIs

let toastContainer = null;

function createToastContainer() {
  if (toastContainer) return toastContainer;
  
  toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  toastContainer.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;
  
  document.body.appendChild(toastContainer);
  return toastContainer;
}

function createToastElement(type, title, text) {
  const toast = document.createElement('div');
  
  const colors = {
    success: { bg: '#dcfce7', border: '#86efac', text: '#166534', icon: '✓' },
    error: { bg: '#fee2e2', border: '#fca5a5', text: '#991b1b', icon: '✕' },
    warning: { bg: '#fef3c7', border: '#fcd34d', text: '#92400e', icon: '⚠' },
    info: { bg: '#dbeafe', border: '#93c5fd', text: '#1e40af', icon: 'ℹ' }
  };
  
  const color = colors[type] || colors.info;
  
  toast.style.cssText = `
    min-width: 300px;
    max-width: 400px;
    padding: 16px 20px;
    background: ${color.bg};
    border: 1px solid ${color.border};
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    color: ${color.text};
    display: flex;
    align-items: flex-start;
    gap: 12px;
    animation: toastSlideIn 0.3s ease-out;
    opacity: 0;
    transform: translateX(100%);
    transition: opacity 0.3s, transform 0.3s;
  `;
  
  toast.innerHTML = `
    <div style="
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: ${color.border};
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: bold;
      flex-shrink: 0;
    ">${color.icon}</div>
    <div style="flex: 1;">
      <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">${title}</div>
      ${text ? `<div style="font-size: 13px; opacity: 0.9;">${text}</div>` : ''}
    </div>
  `;
  
  // Add animation keyframes if not already added
  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes toastSlideIn {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes toastSlideOut {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  return toast;
}

export function toastSuccess({ title, text }) {
  const container = createToastContainer();
  const toast = createToastElement('success', title, text);
  container.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

export function toastError({ title, text }) {
  const container = createToastContainer();
  const toast = createToastElement('error', title, text);
  container.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 4000);
}

export function toastWarning({ title, text }) {
  const container = createToastContainer();
  const toast = createToastElement('warning', title, text);
  container.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });
  
  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}

export function toastInfo({ title, text }) {
  const container = createToastContainer();
  const toast = createToastElement('info', title, text);
  container.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

// Confirm dialog using native browser dialog
let confirmContainer = null;

function createConfirmContainer() {
  if (confirmContainer) return confirmContainer;
  
  confirmContainer = document.createElement('div');
  confirmContainer.id = 'confirm-container';
  confirmContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;
  
  document.body.appendChild(confirmContainer);
  return confirmContainer;
}

export async function confirmDialog({ title, text, confirmText = 'Confirmar', cancelText = 'Cancelar', type = 'warning' }) {
  return new Promise((resolve) => {
    const container = createConfirmContainer();
    
    const colors = {
      warning: { bg: '#fef3c7', border: '#fcd34d', icon: '⚠' },
      danger: { bg: '#fee2e2', border: '#fca5a5', icon: '✕' },
      info: { bg: '#dbeafe', border: '#93c5fd', icon: 'ℹ' },
      success: { bg: '#dcfce7', border: '#86efac', icon: '✓' }
    };
    
    const color = colors[type] || colors.warning;
    
    const dialog = document.createElement('div');
    dialog.style.cssText = `
      background: white;
      border-radius: 16px;
      padding: 24px;
      max-width: 400px;
      width: 90%;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: dialogSlideIn 0.2s ease-out;
    `;
    
    dialog.innerHTML = `
      <style>
        @keyframes dialogSlideIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      </style>
      <div style="display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px;">
        <div style="
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: ${color.bg};
          border: 2px solid ${color.border};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          flex-shrink: 0;
        ">${color.icon}</div>
        <div style="flex: 1;">
          <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1f2937;">${title}</h3>
          <p style="margin: 0; font-size: 14px; color: #6b7280;">${text}</p>
        </div>
      </div>
      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <button id="confirm-cancel" style="
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          background: #f3f4f6;
          color: #4b5563;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        ">${cancelText}</button>
        <button id="confirm-ok" style="
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          background: #ef4444;
          color: white;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        ">${confirmText}</button>
      </div>
    `;
    
    container.appendChild(dialog);
    
    const cancelBtn = dialog.querySelector('#confirm-cancel');
    const okBtn = dialog.querySelector('#confirm-ok');
    
    cancelBtn.addEventListener('mouseenter', () => { cancelBtn.style.background = '#e5e7eb'; });
    cancelBtn.addEventListener('mouseleave', () => { cancelBtn.style.background = '#f3f4f6'; });
    okBtn.addEventListener('mouseenter', () => { okBtn.style.background = '#dc2626'; });
    okBtn.addEventListener('mouseleave', () => { okBtn.style.background = '#ef4444'; });
    
    const cleanup = () => {
      container.style.display = 'none';
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
      confirmContainer = null;
    };
    
    cancelBtn.addEventListener('click', () => {
      cleanup();
      resolve(false);
    });
    
    okBtn.addEventListener('click', () => {
      cleanup();
      resolve(true);
    });
    
    container.addEventListener('click', (e) => {
      if (e.target === container) {
        cleanup();
        resolve(false);
      }
    });
  });
}
