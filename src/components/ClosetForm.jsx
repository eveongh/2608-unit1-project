import {useState} from 'react';
import {CATEGORIES, MAX_NAME_LENGTH} from '../shared.js'

const ClosetForm = ({onSave}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});
  const [imageSrc, setImageSrc] = useState('');

  //when photo picked - e is short for event. in this case, new image is the event.
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(!file) return; 

  //bc we are using local storage, image needs to be turned into text (Base64)
  const reader= new FileReader();
  //when the reader finishes, save the text as the image
  reader.onload=()=> {
    setImageSrc(reader.result);
  };
  reader.readAsDataURL(file);
};

  //validations
  const validate = () => {
    const next = {};
    if (!imageSrc) next.image = 'Please add an image';
    if (name.trim().length > MAX_NAME_LENGTH) {
      next.name= `Please keep the name to ${MAX_NAME_LENGTH} characters or fewer`
    }
    if (!category) next.category = `Please select a category`;
    return next; 
  };

  //for submit button
    const handleSubmit = (e) => {
    e.preventDefault(); //stops the page from reloading
    const nextErrors = validate();
    setErrors(nextErrors); 
    if (nextErrors.image || nextErrors.name || nextErrors.category) return; 

    onSave ({name: name.trim(), category:category, imageSrc:imageSrc});

    //clears the form after successful save
    setName('');
    setCategory('');
    setImageSrc('');
    e.target.reset(); //clears file picker
  };

  //clear button
  const handleClear = () =>{
    setName('');
    setCategory('');
    setImageSrc('');
    }

    return (
      <>
        <form onSubmit = {handleSubmit} noValidate>
        <fieldset>
          <label>Add an item (Required): </label>
          <input type="file" id="image-upload" accept="image/*"
        onChange = {handleImageChange}/> 
        {imageSrc && <img src ={imageSrc} alt = "preview"/>}
        {errors.image && <p role = "alert">{errors.image}</p>}
        </fieldset>
        <fieldset>
          <label>Item name: </label>
          <input type="text" placeholder="Optional" id = "itemname" value = {name} onChange = {(e) => setName (e.target.value)}/>
          {errors.name && <p role = "alert">{errors.name}</p>}
        </fieldset>
        <fieldset>
            <legend>Category (Required): </legend>
            {CATEGORIES.map((cat)=>(
              <span key={cat}>
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={(e) => setCategory(e.target.value)}
                  />
                  <label htmlFor={cat.toLowerCase()}>{cat}</label>
              </span>))}
              {errors.category && <p role="alert">{errors.category}</p>}
        </fieldset>
        <button type="submit" className="btn">Submit</button>
        <button type="button" onClick ={handleClear} className="btn">Clear</button>
        </form>
      </>
    );
  }

export default ClosetForm;