import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faCircleXmark } from "@fortawesome/free-regular-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

function Toast({ Toast, setToast }) {

    useEffect(() => {

        const timer = setTimeout(() => {
            setToast(prev => ({
                ...prev,
                show: false
            }));
        }, 3000);

        return () => clearTimeout(timer);
    }, [Toast.show, setToast]);

    return (
        <AnimatePresence>
            {Toast.show && (
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
                    id="toast"
                >
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-lg">
                        <FontAwesomeIcon
                            icon={(Toast.success) ? faCircleCheck : faCircleXmark}
                            className={(Toast.success) ? "text-green-600" : "text-red-600"}
                        />
                        <span>{Toast.message}</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default Toast;