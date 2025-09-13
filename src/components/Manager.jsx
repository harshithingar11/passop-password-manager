import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [passwordVisibility, setPasswordVisibility] = useState({})
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [authSession, setAuthSession] = useState(null)
    const [showAuthModal, setShowAuthModal] = useState(false)
    const [authPassword, setAuthPassword] = useState("")
    const [pendingPasswordId, setPendingPasswordId] = useState(null)

    const getPasswords = async () => {
      let req = await fetch("http://localhost:3000/")
      let passwords = await req.json()
      setPasswordArray(passwords)
}

    useEffect(() => {
        getPasswords()
        
        // Set up interval to check session expiry
        const sessionCheckInterval = setInterval(() => {
            if (authSession && Date.now() > authSession) {
                setIsAuthenticated(false);
                setAuthSession(null);
                setPasswordVisibility({});
                
                toast.warning('Session expired for security.', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                });
            }
        }, 30000); // Check every 30 seconds
        
        return () => clearInterval(sessionCheckInterval);
        
    }, [authSession])

    const logoutAdmin = () => {
        setIsAuthenticated(false);
        setAuthSession(null);
        setPasswordVisibility({});
        
        toast.info('Logged out successfully.', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const togglePasswordVisibility = (id) => {
        // If trying to show password and not authenticated, show custom modal
        if (!passwordVisibility[id] && !isAuthenticated) {
            setPendingPasswordId(id);
            setShowAuthModal(true);
        } else {
            // Check if session has expired
            if (authSession && Date.now() > authSession) {
                setIsAuthenticated(false);
                setAuthSession(null);
                // Hide all passwords
                setPasswordVisibility({});
                
                toast.warning('Session expired. Please re-authenticate.', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                });
                return;
            }
            
            // Toggle visibility normally
            setPasswordVisibility(prev => ({
                ...prev,
                [id]: !prev[id]
            }));
        }
    }

    const handleAuthSubmit = () => {
        if (authPassword === "admin@123") {
            setIsAuthenticated(true);
            // Set authentication session with expiry (5 minutes)
            const sessionExpiry = Date.now() + (5 * 60 * 1000); // 5 minutes from now
            setAuthSession(sessionExpiry);
            
            setPasswordVisibility(prev => ({
                ...prev,
                [pendingPasswordId]: true
            }));
            
            toast.success('Authentication successful!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
            
            setShowAuthModal(false);
            setAuthPassword("");
            setPendingPasswordId(null);
        } else {
            toast.error('Invalid admin password!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const handleAuthCancel = () => {
        setShowAuthModal(false);
        setAuthPassword("");
        setPendingPasswordId(null);
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src)
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/eyecross.png"
        }
    }

    const savePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
        try {
            const newPassword = { ...form, id: uuidv4() };
            
            // Save to backend
            const response = await fetch("http://localhost:3000/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newPassword),
            });

            if (!response.ok) {
                throw new Error("Failed to save password");
            }

            // Update local state
            setPasswordArray([...passwordArray, newPassword]);
            setform({ site: "", username: "", password: "" });

            toast.success('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });

        } catch (error) {
            console.error("Error saving password:", error);
            toast.error('Failed to save password', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    } else {
        toast.error('All fields must contain more than 3 characters', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }
};

    const deletePassword = async (id) => {
        console.log("Deleting password with id ", id)
        let c = confirm("Do you really want to delete this password?")
        if(c){
            setPasswordArray(passwordArray.filter(item=>item.id!==id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id))) 

            let res = await fetch("http://localhost:3000/", {method: "DELETE", body: JSON.stringify({id}), headers: {"Content-Type": "application/json"}})

            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log("Editing password with id ", id)
        setform({...passwordArray.filter(i=>i.id===id)[0], id: id}) 
        setPasswordArray(passwordArray.filter(item=>item.id!==id)) 
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />
            {/* Same as */}
            <ToastContainer />
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>
            <div className="p-3 md:mycontainer min-h-[88.2vh]">
                <h1 className='text-4xl text font-bold text-center'>
                    <span className='text-green-500'> &lt;</span>
                    <span>Pass</span><span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>
                
                {isAuthenticated && (
                    <div className='flex justify-center mt-2'>
                        <button 
                            onClick={logoutAdmin}
                            className='bg-red-400 hover:bg-red-300 text-white px-4 py-1 rounded-full text-sm border border-red-600'
                        >
                            Admin Logout
                        </button>
                    </div>
                )}

                <div className="flex flex-col p-4 md:px-40 text-black gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
                            <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={26} src="/eye.png" alt="eye" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex justify-center items-center gap-2 bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover">
                        </lord-icon>
                        Save</button>
                </div>

                <div className="passwords overflow-x-auto">
                    <h2 className='font-bold text-2xl py-4 px-4 md:px-15'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className='px-4 md:px-15'> No passwords to show</div>}
                    {passwordArray.length != 0 && 
                    <div className='p-3'>
                        <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2 px-2'>Site</th>
                                    <th className='py-2 px-2'>Username</th>
                                    <th className='py-2 px-2'>Password</th>
                                    <th className='py-2 px-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 px-2 border border-white text-center truncate max-w-[100px]'>
                                            <div className='flex items-center justify-center'>
                                                <a href={item.site} target='_blank' className='truncate'>{item.site}</a>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 px-2 border border-white text-center truncate max-w-[100px]'>
                                            <div className='flex items-center justify-center'>
                                                <span className='truncate'>{item.username}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 px-2 border border-white text-center truncate max-w-[100px]'>
                                            <div className='flex items-center justify-center'>
                                                <span className='truncate'>
                                                    {passwordVisibility[item.id] && isAuthenticated 
                                                        ? item.password 
                                                        : '••••••••'}
                                                </span>
                                                <div className='lordiconcopy size-7 cursor-pointer ml-1' onClick={() => { togglePasswordVisibility(item.id) }}>
                                                    <img 
                                                        className='p-1' 
                                                        width={20} 
                                                        src={passwordVisibility[item.id] && isAuthenticated ? "/eyecross.png" : "/eye.png"} 
                                                        alt="toggle visibility" 
                                                        title={isAuthenticated ? "Hide password" : "Show password (requires admin authentication)"}
                                                    />
                                                </div>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='justify-center py-2 px-2 border border-white text-center'>
                                            <span className='cursor-pointer mx-1' onClick={()=>{editPassword(item.id)}}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/gwlusjdu.json"
                                                    trigger="hover"
                                                    style={{"width":"25px", "height":"25px"}}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-1'onClick={()=>{deletePassword(item.id)}}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/skkahier.json"
                                                    trigger="hover"
                                                    style={{"width":"25px", "height":"25px"}}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>
                    </div>}
                </div>
            </div>

            {/* Custom Authentication Modal */}
            {showAuthModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4 shadow-2xl border-2 border-green-400">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-green-800 mb-2">
                                🔐 Admin Authentication
                            </h2>
                            <p className="text-gray-600">Enter admin password to view passwords</p>
                        </div>
                        
                        <div className="mb-6">
                            <input
                                type="password"
                                value={authPassword}
                                onChange={(e) => setAuthPassword(e.target.value)}
                                placeholder="Enter admin password"
                                className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:outline-none"
                                onKeyPress={(e) => e.key === 'Enter' && handleAuthSubmit()}
                                autoFocus
                            />
                        </div>
                        
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={handleAuthCancel}
                                className="px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAuthSubmit}
                                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                            >
                                Authenticate
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Manager