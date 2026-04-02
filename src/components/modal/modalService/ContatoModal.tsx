import { useState, type ChangeEvent, type FormEvent } from "react"
import { ContatoModalContainer } from "./styles"

type ContatoFormData = {
  nome: string
  email: string
  numero: string
  descricao: string
}

type props = {
    close: () => void
}

export default function ContatoModal({ close }: props) {
  const [form, setForm] = useState<ContatoFormData>({
    nome: "",
    email: "",
    numero: "",
    descricao: "",
  })

  const handleChange = (field: keyof ContatoFormData) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const payload: ContatoFormData = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      numero: form.numero.trim(),
      descricao: form.descricao.trim(),
    }

    console.log("Contato submit:", payload)
    // Aqui você pode enviar para API/fetch, state global, etc.

    setForm({ nome: "", email: "", numero: "", descricao: "" })
  }

  return (
    <ContatoModalContainer>
    <div className="backgroud" onClick={close} />
        <div className="formulario">
          <h3>Entre em contato conosco:</h3>
        <form onSubmit={handleSubmit}>
          <label className="input name" htmlFor="nome">
            <span>Nome: </span>
            <input
              id="nome"
              type="text"
              className="name-input"
              value={form.nome}
              onChange={handleChange("nome")}
              required
            />
          </label>

          <label className="input email" htmlFor="email">
            <span>Email: (opcional) </span>
            <input
              id="email"
              type="email"
              className="email-input"
              value={form.email}
              onChange={handleChange("email")}
            />
          </label>

          <label className="input name" htmlFor="numero">
            <span>Número para contato: </span>
            <input
              id="numero"
              type="tel"
              className="tell-input"
              value={form.numero}
              onChange={handleChange("numero")}
              required
            />
          </label>

          <label className="input name" htmlFor="descricao">
            <span>Observação ou descrição: (opcional) </span>
            <textarea
              id="descricao"
              className="name-input"
              value={form.descricao}
              onChange={handleChange("descricao")}
            />
          </label>

          <button type="submit">Enviar</button>
        </form>
      </div>
    </ContatoModalContainer>
  )
}