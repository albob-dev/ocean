const config = {
  plugins: {
    "@tailwindcss/postcss": { theme :{
      extend: {
        container: {
          center: true,
          padding: "1.5rem"
        }
      }
    }},
  },
};

export default config;
