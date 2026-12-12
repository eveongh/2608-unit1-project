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

 //bc we are using local storage, image needs to be converted into Base64... 
 //spread syntax '...' to copy existing key-value pairs into the new object
  setErrors((prev)=> ({...prev,image:''}));
  const reader = new FileReader();
  reader.onload=()=>setImageSrc(reader.result);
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
    if (Object.keys(nextErrors).length>0) return; 

    onSave({name: name.trim(),category, imageSrc});

    //clears the form after successful save
    setName('');
    setCategory('');
    setImageSrc('');
    e.target.reset();
  }

  //clear button
  const handleClear = () =>{
    setName('');
    setCategory('');
    setImageSrc('');
    }

    return (
      <>
      
        <form id="searchbar">
          <fieldset>
              <label htmlFor="searchbar">Search: </label>
          <input type="text" id = "searchbar" />
          </fieldset>
        </form>

        <form onSubmit = {handleSubmit} noValidate>
        <fieldset>
          <label htmlFor="image-upload">Add an item: </label>
          <input type="file" id="image-upload" accept="image/*"
        onChange = {handleImageChange}/> 
        {imageSrc && <img src ={imageSrc} alt = "preview"/>}
        {errors.image && <p role = "alert">{errors.image}</p>}
        </fieldset>
        <fieldset>
          <label htmlFor="itemname">Item name: </label>
          <input type="text" placeholder="Optional" id = "itemname" value = {name} onChange = {(e) => setName (e.target.value)}/>
          {errors.name && <p role = "alert">{errors.name}</p>}
        </fieldset>
        <fieldset>
            <legend>Category (Required)</legend>
            {CATEGORIES.map((cat)=>(
              <span key={cat}>
                <input
                  type="radio"
                  id={cat.toLowerCase()}
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={(e) => setCategory(e.target.value)}
                  />
                  <label htmlFor={cat.toLowerCase()}>{cat}</label>
              </span>))}
              {errors.category && <p role="alert">{errors.category}</p>}
        </fieldset>
        <button type="submit">Submit</button>
        <button type="button" onClick ={handleClear}>Clear</button>
        </form>
      </>
    );
  }

export default ClosetForm;