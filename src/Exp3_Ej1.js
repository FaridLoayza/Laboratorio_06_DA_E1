import React from 'react';
const TableHeader = () => {
  return (
    <thead>
      <tr>
        <th>#</th>
        <th>Nombre</th>
        <th>Rol</th>
      </tr>
    </thead>
  );
};
const TableBody = (props) => {
  const filas = props.data.map((persona, index) => (
    <tr key={index}>
      <td>{index + 1}</td>
      <td>{persona.nombre}</td>
      <td>{persona.rol}</td>
    </tr>
  ));
  return <tbody>{filas}</tbody>;
};
class Table extends React.Component {
  render() {
    const { data } = this.props;
    return (
      <table border="1" style={{ borderCollapse: 'collapse', margin: 'auto', width: '60%' }}>
        <TableHeader />
        <TableBody data={data} />
      </table>
    );
  }
}
export default Table;
