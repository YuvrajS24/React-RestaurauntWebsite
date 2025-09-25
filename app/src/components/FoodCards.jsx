import styled from "styled-components"



const FoodCards = ({food}) => {

      const BASE_URL="http://localhost:9000";

  return (
 <>
    <Card>
     
     <div className="food_image">

     <img src={BASE_URL + food.image}/>

     </div>


     <div className="food_info">


   <div className="info">

     <h3>{food.name}</h3>
     <p>{food.text}</p>

     </div>

     <button>${food.price.toFixed(2)}</button>

     </div>

    


    </Card>

</>
 
  )
}

export default FoodCards


const Card = styled.div`

  @media(max-width:400px){
 
    display: flex;
    flex-shrink: 0;
  
  

  

}

width: 340px;
height: 167px;
border:0.66px solid;
border-radius:20px;
display: flex;
padding: 8px;
margin-top: 30px;


    background-blend-mode: overlay, normal;
  backdrop-filter: blur(13.1842px);


   border-image-source: radial-gradient(
      80.69% 208.78% at 108.28% 112.58%,
      #eabfff 0%,
      rgba(135, 38, 183, 0) 100%
    ),


      radial-gradient(
      80.38% 222.5% at -13.75% -12.36%,
      #98f9ff 0%,
      rgba(255, 255, 255, 0) 100%
    );


      background: url(.png),
    radial-gradient(
      90.16% 143.01% at 15.32% 21.04%,
      rgba(165, 239, 255, 0.2) 0%,
      rgba(110, 191, 244, 0.0447917) 77.08%,
      rgba(70, 144, 213, 0) 100%
    );


.food_info{
display:flex ;
flex-direction: column;
justify-content: space-between;
gap:10px;
font-family: 'Poppins';
align-items: end;

}

.info{
    display: flex;
    flex-direction: column;
    gap:10px;
}

.info p{
    font-size: 15px;
    font-weight:300;
}

button{

    width: 60px;
    background-color:#FF4343;
    color:white;
    border: none;
    cursor: pointer;
    border-radius: 5px;
    transition: 0.2s ease-in-out;


}

button:hover{
    background-color:#f72e2e;
}



`

