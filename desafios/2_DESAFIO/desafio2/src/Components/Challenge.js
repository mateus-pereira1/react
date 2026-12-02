const Challenge = () =>{
    let number1 = 5;
    let number2 = 4;
    
    
    return(
        <div>
            <h1>Valores do Componente são: {number1} e {number2}</h1>
            <button onClick={console.log(number1+number2)}>Clique aqui</button>
        </div>
    );
};

export default Challenge;