module Api
  module V1
    # Entrega el token CSRF que el backoffice React debe enviar en las
    # peticiones mutables (POST/PUT/PATCH/DELETE) que usan la cookie de sesión.
    class CsrfController < ApplicationController
      def show
        render json: { data: { csrf_token: form_authenticity_token }, errors: [] }
      end
    end
  end
end
