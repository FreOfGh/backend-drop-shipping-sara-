"use client" // Asegúrate de que tenga el use client arriba

import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="max-w-sm w-full flex flex-col items-center bg-white p-8 rounded-rounded shadow-xl border border-gray-100"
      data-testid="login-page"
    >
      {/* LOGO O ICONO VISUAL */}
      <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mb-4">
        <span className="text-brand font-bold text-xl">S</span>
      </div>

      <h1 className="text-2xl font-black uppercase mb-2 text-center">
        ¡Qué bueno verte!
      </h1>
      <p className="text-center text-small-regular text-ui-fg-subtle mb-8">
        Ingresa a tu cuenta en <span className="text-brand font-bold">Sara Store</span> para gestionar tus pedidos y envíos.
      </p>

      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-3">
          <Input
            label="Correo electrónico"
            name="email"
            type="email"
            title="Ingresa un correo válido."
            autoComplete="email"
            required
            data-testid="email-input"
            // El componente Input de Medusa suele heredar estilos, 
            // pero asegúrate de que se vea limpio.
          />
          <Input
            label="Contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>

        <ErrorMessage error={message} data-testid="login-error-message" />
        
        <SubmitButton 
          data-testid="sign-in-button" 
          className="w-full mt-6 bg-brand hover:bg-brand-dark text-white font-bold py-3 rounded-large transition-all shadow-lg shadow-brand/20"
        >
          INICIAR SESIÓN
        </SubmitButton>
      </form>

      <div className="flex flex-col items-center gap-y-2 mt-8">
        <span className="text-center text-ui-fg-base text-small-regular">
          ¿Aún no tienes cuenta?
        </span>
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="text-brand font-bold underline hover:text-brand-dark transition-colors"
          data-testid="register-button"
        >
          Regístrate ahora y recibe ofertas
        </button>
      </div>
    </div>
  )
}

export default Login