import { useEffect, useState } from "react";


function RecordForm({ onAdd, onUpdate, editData, cancelEdit }) {
const [name, setName] = useState("");
const [value, setValue] = useState("");
const [error, setError] = useState("");


useEffect(() => {
if (editData) {
setName(editData.name);
setValue(editData.value);
}
}, [editData]);


const handleSubmit = (e) => {
e.preventDefault();


if (name === "" || value === "") {
setError("All fields are required");
return;
}


if (editData) {
onUpdate({ ...editData, name, value });
} else {
onAdd({ id: Date.now(), name, value });
}


setName("");
setValue("");
setError("");
};


return (
<form onSubmit={handleSubmit}>
<h3>{editData ? "Edit Record" : "Add Record"}</h3>


<input
type="text"
placeholder="Name"
value={name}
onChange={(e) => setName(e.target.value)}
/>


<input
type="text"
placeholder="Value"
value={value}
onChange={(e) => setValue(e.target.value)}
/>


{error && <p style={{ color: "red" }}>{error}</p>}


<button type="submit">{editData ? "Update" : "Add"}</button>
{editData && (
<button type="button" onClick={cancelEdit}>
Cancel
</button>
)}
</form>
);
}


export default RecordForm;