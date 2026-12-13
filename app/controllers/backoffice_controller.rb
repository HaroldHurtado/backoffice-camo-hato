class BackofficeController < ActionController::Base
  def index
    index_path = Rails.public_path.join("backoffice", "index.html")

    if index_path.exist?
      send_file index_path, type: "text/html", disposition: :inline
    else
      render plain: "El backoffice no está compilado. Ejecuta: cd frontend && npm run build",
             status: :not_found
    end
  end
end
