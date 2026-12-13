module Api
  module V1
    class HealthController < ApplicationController
      def index
        render json: {
          data: {
            status: "ok",
            app: "BackofficeCamoHato",
            environment: Rails.env,
            time: Time.current.to_s
          }
        }
      end
    end
  end
end
