const AlertModal = ({message, onClose}) => {
    //if there is no message, show nothing
    if (!message) return null; 

    return (
        <div className="modal-container" onClick={onClose}>
            <div className="modal" role="alertdialog" onClick={(e)=>e.stopPropagation()}>
                <p>{message}</p>
                <button type="button" onClick={onClose} className="btn">OK</button>
            </div>
        </div>

    )
}

export default AlertModal;