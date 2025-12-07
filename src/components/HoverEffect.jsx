import { useHover } from '../hooks/useHover.js';

export const HoverEffect = () => {
  const { hovered, ref } = useHover();

  return (
    <div 
      ref={ref}
      style={{
        padding: '20px',
        border: '2px solid #ccc',
        borderRadius: '8px',
        textAlign: 'center',
        cursor: 'pointer',
        backgroundColor: hovered ? '#eb2727ff' : '#3adf19ff',
        transition: 'background-color 0.3s ease'
      }}
    >
      {hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}
    </div>
  );
};
