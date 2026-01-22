
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div className="bg-primary py-8 text-white">
      <div className="container mx-auto">
        <div>
          <p className="pt-7 text-center text-sm">
            © {year} Ocd. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
