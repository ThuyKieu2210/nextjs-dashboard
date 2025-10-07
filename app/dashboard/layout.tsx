import SideNav from '@/app/ui/dashboard/sidenav';
// SideNav: thành phần bố cục, bất kì thành phần nào 
//nhập vào tệp này sẽ là một phần của bố cục
export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
            <div className="w-full flex-none md:w-64">
                <SideNav />
            </div>
            <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
        </div>
    );
}