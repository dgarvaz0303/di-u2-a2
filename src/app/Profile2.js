import {Avatar} from "./Profile.js"

function Carta({children}){
 return (
    <div className="card">
      {children}
    </div>
  );
}


export default function Profile2() {
    return (
      <div>
        
        <Carta>
          <div className="card-content">
            <h1>Foto</h1>
            <Avatar
              size={100}
              person={{ 
              name: 'Aklilu Lemma',
              imageId: 'OKS67lh'
                }}
              />
          </div>
        </Carta>
        <Carta>
          <div className="card-content">
            <h1>Información</h1>
            <p>Aklilu Lemma fue un destacado científico etíope que descubrió un tratamiento natural para la esquistosomiasis.</p>
          </div>
        </Carta>
      </div>
    );
  }
  