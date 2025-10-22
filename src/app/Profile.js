import { getImageUrl } from './utils2.js';

export function Avatar({ person, size }) {
  var tamaño=""
  if(size<90){
    tamaño="b"
  }
  return (
    <img
      className="avatar"
      src={getImageUrl(person, tamaño)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <Avatar
      size={200}
      person={{ 
        name: 'Gregorio Y. Zara', 
        imageId: '7vQD0fP'
      }}
    />
  );
}
