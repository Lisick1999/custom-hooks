import { useViewportSize } from '../hooks/useViewportSize.js';

export const ViewportInfo = () => {
  const { width, height } = useViewportSize();

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h2>Информация о размерах окна</h2>
      <p><strong>Ширина:</strong> {width}px</p>
      <p><strong>Высота:</strong> {height}px</p>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '10px', 
        backgroundColor: '#f8a5a5ff',
        borderRadius: '4px'
      }}>
        <small>Измените размер окна браузера, чтобы увидеть обновленные значения</small>
      </div>
    </div>
  );
}
