# Correos del módulo de autenticación.
# Devise llama a `reset_password_instructions` en el mailer configurado en devise.rb.
class AuthMailer < ApplicationMailer
  def reset_password_instructions(user, token, _opts = {})
    @user = user
    @reset_password_url = "#{Rails.application.config.x.backoffice_url}/reset-password?token=#{token}"

    mail(to: user.email, subject: "Restablece tu contraseña")
  end
end
