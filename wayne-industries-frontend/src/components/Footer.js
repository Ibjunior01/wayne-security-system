
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 p-4 text-white text-center shadow-inner mt-auto">
            <div className="container mx-auto">
                <p>&copy; {new Date().getFullYear()} Wayne Industries. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;