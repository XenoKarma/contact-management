import { useEffect, useState } from "react";
import { useLocalStorage } from "react-use";
import { Link } from "react-router";
import { contactList, contactDelete } from "../../lib/api/ContactApi";
import { alertError, alertSuccess, alertConfirm } from "../../lib/alert";

export default function ContactList() {

    const [token] = useLocalStorage("token", "");
    const [searchName, setSearchName] = useState("");
    const [searchEmail, setSearchEmail] = useState("");
    const [searchPhone, setSearchPhone] = useState("");
    const [page, setPage] = useState(1);
    const [contacts, setContacts] = useState([]);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function fetchContacts() {
        setIsLoading(true);
        try {
            const response = await contactList(token, {name: searchName, email: searchEmail, phone: searchPhone, page});
            const responseBody = await response.json();

            if (response.status === 200) {
                setContacts(responseBody.data);
            } else {
                await alertError(responseBody.errors);
            }
        } catch (error) {
            await alertError("Failed to fetch contacts");
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchContacts();
    }, [page]);

    async function handleSearch(e) {
        e.preventDefault();
        setPage(1);
        fetchContacts();
    }

    async function handleDelete(id) {
        const result = await alertConfirm("You won't be able to revert this!");

        if (!result.isConfirmed) {
            return;
        }

        try {
            const response = await contactDelete(token, id);
            const responseBody = await response.json();

            if (response.status === 200) {
                await alertSuccess("Contact deleted successfully");
                fetchContacts();
            } else {
                await alertError(responseBody.errors);
            }
        } catch (error) {
            await alertError("Failed to delete contact");
        }
    }

    function handlePreviousPage() {
        if (page > 1) {
            setPage(page - 1);
        }
    }

    function handleNextPage() {
        setPage(page + 1);
    }

    const randomColors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-pink-500', 'bg-yellow-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'];

    function getRandomColor(index) {
        return randomColors[index % randomColors.length];
    }

    return (
        <div>
            <div className="flex items-center mb-6">
                <i className="fas fa-users text-blue-400 text-2xl mr-3" />
                <h1 className="text-2xl font-bold text-white">My Contacts</h1>
            </div>
            <div className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 p-6 mb-8 animate-fade-in">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                    <div className="flex items-center">
                        <i className="fas fa-search text-blue-400 mr-3" />
                        <h2 className="text-xl font-semibold text-white">Search Contacts</h2>
                    </div>
                    <button type="button" className="text-gray-300 hover:text-white hover:bg-gray-700 p-2 rounded-full focus:outline-none transition-all duration-200">
                        <i className={`fas fa-chevron-${isSearchOpen ? 'up' : 'down'} text-lg`} />
                    </button>
                </div>
                {isSearchOpen && (
                    <form onSubmit={handleSearch} className="mt-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div>
                                <label htmlFor="search_name" className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-user text-gray-500" />
                                    </div>
                                    <input type="text" id="search_name" name="search_name" className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" placeholder="Search by name" value={searchName} onChange={(e) => setSearchName(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="search_email" className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-envelope text-gray-500" />
                                    </div>
                                    <input type="text" id="search_email" name="search_email" className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" placeholder="Search by email" value={searchEmail} onChange={(e) => setSearchEmail(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="search_phone" className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-phone text-gray-500" />
                                    </div>
                                    <input type="text" id="search_phone" name="search_phone" className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" placeholder="Search by phone" value={searchPhone} onChange={(e) => setSearchPhone(e.target.value)} />
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 text-right">
                            <button type="submit" className="px-5 py-3 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5">
                                <i className="fas fa-search mr-2" /> Search
                            </button>
                        </div>
                    </form>
                )}
            </div>
            {isLoading ? (
                <div className="text-center text-white py-10">
                    <i className="fas fa-spinner fa-spin text-3xl" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Link to="/dashboard/contacts/create" className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom overflow-hidden border-2 border-dashed border-gray-700 card-hover animate-fade-in">
                            <div className="block p-6 h-full cursor-pointer">
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <div className="w-20 h-20 bg-gradient rounded-full flex items-center justify-center mb-5 shadow-lg transform transition-transform duration-300 hover:scale-110">
                                        <i className="fas fa-user-plus text-3xl text-white" />
                                    </div>
                                    <h2 className="text-xl font-semibold text-white mb-3">Create New Contact</h2>
                                    <p className="text-gray-300">Add a new contact to your list</p>
                                </div>
                            </div>
                        </Link>
                        {contacts.map((contact, index) => (
                            <div key={contact.id} className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden card-hover animate-fade-in">
                                <div className="p-6">
                                    <Link to={`/dashboard/contacts/${contact.id}`} className="block cursor-pointer hover:bg-gray-700 rounded-lg transition-all duration-200 p-3">
                                        <div className="flex items-center mb-3">
                                            <div className={`w-10 h-10 ${getRandomColor(index)} rounded-full flex items-center justify-center mr-3 shadow-md`}>
                                                <i className="fas fa-user text-white" />
                                            </div>
                                            <h2 className="text-xl font-semibold text-white hover:text-blue-300 transition-colors duration-200">{contact.first_name} {contact.last_name}</h2>
                                        </div>
                                        <div className="space-y-3 text-gray-300 ml-2">
                                            <p className="flex items-center">
                                                <i className="fas fa-user-tag text-gray-500 w-6" />
                                                <span className="font-medium w-24">First Name:</span>
                                                <span>{contact.first_name}</span>
                                            </p>
                                            <p className="flex items-center">
                                                <i className="fas fa-user-tag text-gray-500 w-6" />
                                                <span className="font-medium w-24">Last Name:</span>
                                                <span>{contact.last_name}</span>
                                            </p>
                                            <p className="flex items-center">
                                                <i className="fas fa-envelope text-gray-500 w-6" />
                                                <span className="font-medium w-24">Email:</span>
                                                <span>{contact.email || '-'}</span>
                                            </p>
                                            <p className="flex items-center">
                                                <i className="fas fa-phone text-gray-500 w-6" />
                                                <span className="font-medium w-24">Phone:</span>
                                                <span>{contact.phone || '-'}</span>
                                            </p>
                                        </div>
                                    </Link>
                                    <div className="mt-4 flex justify-end space-x-3">
                                        <Link to={`/dashboard/contacts/${contact.id}/edit`} className="px-4 py-2 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-md flex items-center">
                                            <i className="fas fa-edit mr-2" /> Edit
                                        </Link>
                                        <button onClick={() => handleDelete(contact.id)} className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-md flex items-center">
                                            <i className="fas fa-trash-alt mr-2" /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {contacts.length === 0 && (
                        <div className="text-center text-gray-400 py-10">
                            <i className="fas fa-address-book text-5xl mb-4" />
                            <p>No contacts found. Create your first contact!</p>
                        </div>
                    )}
                    <div className="mt-10 flex justify-center">
                        <nav className="flex items-center space-x-3 bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 p-3 animate-fade-in">
                            <button onClick={handlePreviousPage} disabled={page === 1} className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed">
                                <i className="fas fa-chevron-left mr-2" /> Previous
                            </button>
                            <button onClick={() => setPage(1)} className={`px-4 py-2 ${page === 1 ? 'bg-gradient text-white shadow-md' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium`}>
                                1
                            </button>
                            <button onClick={() => setPage(2)} className={`px-4 py-2 ${page === 2 ? 'bg-gradient text-white shadow-md' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium`}>
                                2
                            </button>
                            <button onClick={() => setPage(3)} className={`px-4 py-2 ${page === 3 ? 'bg-gradient text-white shadow-md' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium`}>
                                3
                            </button>
                            <button onClick={handleNextPage} disabled={contacts.length === 0} className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed">
                                Next <i className="fas fa-chevron-right ml-2" />
                            </button>
                        </nav>
                    </div>
                </>
            )}
        </div>
    )
}
