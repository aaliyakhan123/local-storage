import RecordRow from "./RecordRow";


function RecordList({ records, onEdit, onDelete }) {
if (records.length === 0) {
return <p>No Records Found</p>;
}


return (
<table border="1" cellPadding="8">
<thead>
<tr>
<th>Name</th>
<th>Value</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{records.map((rec) => (<RecordRow
key={rec.id}
record={rec}
onEdit={onEdit}
onDelete={onDelete}
/>
))}
</tbody>
</table>
);
}


export default RecordList;