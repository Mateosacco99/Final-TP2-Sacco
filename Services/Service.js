
class Service {
    data = [];

    getAll=async () => {
        try {
            return this.data;
        } catch (error) {
            throw new Error(error.message);
        }
    }
}

export default Service;