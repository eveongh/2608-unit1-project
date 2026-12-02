const ClosetForm = () => {
    return (
        <form>
        <fieldset>
          <label htmlFor="image-upload">Add an item: </label>
          <input type="file" id="image-upload" accept="image/*"/> 
        </fieldset>
        <fieldset>
          <label htmlFor="itemname">Item name: </label>
          <input type="text" placeholder="Optional"/>
        </fieldset>
        <fieldset>
            <legend>Category (Required)</legend>
            <input type="radio" id="top" name="category" required/>
            <label htmlFor="top">Top</label>
            <input type="radio" id="bottom" name="category" required/>
            <label htmlFor="bottom">Bottom</label>
            <input type="radio" id="shoes" name="category" required/>
            <label htmlFor="shoes">Shoes</label>
            <input type="radio" id="outerwear" name="category" required/>
            <label htmlFor="outerwear">Outerwear</label>
            <input type="radio" id="accessories" name="category" required/>
            <label htmlFor="accessories">Accessories</label>
        </fieldset>
        <button type="submit">Submit</button>
        </form>
    )
}

export default ClosetForm;