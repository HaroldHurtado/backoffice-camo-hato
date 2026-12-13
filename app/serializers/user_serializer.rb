# Datos públicos del usuario que se exponen en la API.
class UserSerializer
  def self.call(user)
    new(user).as_json
  end

  def initialize(user)
    @user = user
  end

  def as_json
    { id: @user.id, email: @user.email }
  end
end
