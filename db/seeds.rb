# Crea (si no existe) el primer usuario administrador del backoffice.
# Las credenciales se toman de variables de entorno; nunca se guardan en el repo.
#
#   ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=... bin/rails db:seed
#
email = ENV.fetch("ADMIN_EMAIL", "admin@camohato.local")
password = ENV.fetch("ADMIN_PASSWORD", "ChangeMe123!")

user = User.find_or_initialize_by(email: email)

if user.new_record?
  user.password = password
  user.password_confirmation = password
  user.save!
  puts "Usuario creado: #{email}"
else
  puts "El usuario ya existe: #{email}"
end
