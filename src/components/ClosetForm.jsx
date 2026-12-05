import {useState} from 'react';
import {CATEGORIES, MAX_NAME_LENGTH} from '../shared.js'

const ClosetForm = ({onSave}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState('');

  const validate = () => {
    const next = {};
    if (name.trim().length>MAX_NAME_LENGTH)
      next.name=`Please keep name to ${MAX_NAME_LENGTH} characters or fewer.`
    if (!category) next.category = 'Please pick a category';
    return next; 
  };

  //for submit button
  const handleSubmit = (e) => {
    e.preventDefault(); //stops the page from reloading
    const nextErrors = validate();
    setErrors(nextErrors); 
    if (Object.keys(nextErrors).length>0) return; 

    onSave({name:name.trim(), category});

    //clears the form after successful save
    setName('');
    setCategory('');
  }

    return (
        <form onSubmit = {handleSubmit} noValidate>
        <fieldset>
          <label htmlFor="image-upload">Add an item: </label>
          <input type="file" id="image-upload" accept="image/*"/> 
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
        </form>
    );
};


export default ClosetForm;