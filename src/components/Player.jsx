import { useState } from 'react';
export default function Player({ initialName, symbol, isActive, onNameChange }) {
    const [ isEditing, setIsEditing ] = useState(false);
    const [ editedName, setEditedName ] = useState(initialName);

    const handleEdit = () => {
        setIsEditing((editing) => !editing);
    }

    const handleChange = (event) => {
        setEditedName(event.target.value);
    }
    
    const handleSave = () => {
        setIsEditing(false);
        onNameChange(symbol, editedName);
    }
    let playerName = <span className='player-name'>{editedName}</span>

    if (isEditing) {
        playerName = (
        <input 
            type="text" 
            required
            value={editedName}
            onChange={handleChange}
        />);
    }

    return (
        <>
            <li className={isActive ? 'active': undefined}>
            <span className="player">
                {playerName}
                <span className='player-symbol'>{symbol}</span>
            </span>
            {!isEditing && <button onClick={handleEdit}>Edit</button>}
            {isEditing && <button onClick={handleSave}>Save</button>}
          {/* <button onClick={handleEdit}>{isEditing ? 'Save':'Edit'}</button>           */}
          </li>
        </>
    )
}