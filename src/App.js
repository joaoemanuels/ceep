import React from "react";
import NotasList from "./components/NotasList";
import NotasForm from "./components/NotasForm";

function App() {
	return (
		<section>
			<NotasForm />

			<NotasList />
		</section>
	);
}
export default App;
