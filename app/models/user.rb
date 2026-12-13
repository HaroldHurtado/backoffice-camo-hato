require "digest"

class User < ApplicationRecord
  # Sin :registerable ni :rememberable: los usuarios los crea un administrador
  # (seeds) y el backoffice usa una sesión con expiración por inactividad.
  devise :database_authenticatable, :recoverable, :trackable, :timeoutable, :validatable

  API_TOKEN_BYTES = 32

  # Busca el usuario por el digest del token recibido en Authorization: Bearer.
  def self.find_by_api_token(token)
    return if token.blank?

    find_by(api_token_digest: digest_api_token(token))
  end

  def self.digest_api_token(token)
    Digest::SHA256.hexdigest(token)
  end

  # Genera un token nuevo, lo devuelve en claro UNA sola vez y guarda su digest.
  # El token anterior queda invalidado.
  def generate_api_token!
    token = SecureRandom.base58(API_TOKEN_BYTES)
    update!(api_token_digest: self.class.digest_api_token(token))
    token
  end

  def revoke_api_token!
    update!(api_token_digest: nil)
  end
end
