/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [text, setText] = useState('');
  const timer = useRef(null);
  const show = useCallback((message) => {
    clearTimeout(timer.current);
    setText(message);
    timer.current = setTimeout(() => setText(''), 3000);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      {text && <div role="status" style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 1000, padding: '12px 20px', borderRadius: 8, background: '#166534', color: '#fff' }}>{text}</div>}
    </ToastContext.Provider>
  );
}
