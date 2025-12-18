function RecordRow({ record, onEdit, onDelete }) {
return (
<tr>
<td>{record.name}</td>
<td>{record.value}</td>
<td>
<button onClick={() => onEdit(record.id)}>Edit</button>
<button onClick={() => onDelete(record.id)}>Delete</button>
</td>
</tr>
);
}


export default RecordRow;