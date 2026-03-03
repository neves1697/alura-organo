import "./CampoTexto.css"

const CampoTexto = (props) => {
    
    return (
        <div className="campo-texto">
            <label required={props.obrigatorio}>{props.label}</label>
            <input required={props.obrigatorio} placeholder={props.placeholder}/>
        </div>
    );
}

export default CampoTexto;